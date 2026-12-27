from sqlalchemy.orm import Session
from math import radians, sin, cos, sqrt, atan2
from . import models
from transformers import pipeline

classifier = pipeline(
    "zero-shot-classification",
    model="MoritzLaurer/deberta-v3-xsmall-zeroshot-v1.1-all-33",
    use_safetensors=True
)

def analyze_complaint(title: str, description: str):

    complaint_text = f"{title}. {description}"

    candidate_labels = [
        "Potholes",
        "Damaged road surfaces",
        "Road cracks",
        "Road subsidence",
        "Damaged footpaths",
        "Missing manhole covers",
        "Damaged speed breakers",
        "Damaged road dividers",
        "Damaged bridges",
        "Damaged pedestrian crossings",

        "Water leakage",
        "Broken water pipelines",
        "Water supply disruption",
        "Contaminated drinking water",
        "Low water pressure",
        "Water tanker supply problems",
        "Broken water meters",

        "Blocked drainage",
        "Sewage overflow",
        "Open drains",
        "Damaged sewage pipelines",
        "Waterlogging",
        "Damaged drainage covers",
        "Rainwater harvesting system damage",

        "Garbage accumulation",
        "Illegal waste dumping",
        "Overflowing public dustbins",
        "Poor waste collection",
        "Public littering",
        "Plastic waste accumulation",
        "Biomedical waste dumping",
        "Construction debris dumping",
        "Open garbage burning",
        "Foul smell from waste",

        "Streetlight failure",
        "Exposed electrical wires",
        "Damaged electric poles",
        "Fallen electric poles",
        "Damaged transformers",
        "Power supply disruption",
        "Damaged public utility cables",
        "Exposed electrical panels",

        "Damaged traffic signals",
        "Broken road signs",
        "Missing road signs",
        "Traffic congestion caused by infrastructure",
        "Parking obstruction",
        "Damaged bus stops",

        "Damaged public benches",
        "Damaged public toilets",
        "Damaged parks",
        "Damaged playground equipment",
        "Unsafe construction sites",
        "Missing public safety railings",
        "Public property vandalism",

        "Fallen trees",
        "Tree branches obstructing roads",
        "Air pollution",
        "Noise pollution",
        "Mosquito breeding sites",

        "Footpath encroachment",
        "Road encroachment",
        "Illegal construction on public land",
        "Illegal occupation of government land",
        "Encroachment on public parks",
        "Encroachment on drainage channels",
        "Encroachment on lake boundaries",
        "Illegal street vending obstruction",
        "Unauthorized extension of buildings",
        "Obstruction of public access roads"
    ]

    result = classifier(
        complaint_text,
        candidate_labels=candidate_labels
    )

    return result["labels"][0]

def find_matching_issue(db: Session, category: str, latitude: float, longitude: float):

    issues = db.query(models.Issue).filter(
        models.Issue.category == category,models.Issue.status.in_(["reported", "in_progress"])
    ).all()

    closest_issue = None
    min_distance = 0.1  # Maximum matching distance: 100 metres

    for issue in issues:

        distance = calculate_distance(
            latitude,
            longitude,
            issue.latitude,
            issue.longitude
        )

        if distance <= min_distance:
            min_distance = distance
            closest_issue = issue

    return closest_issue
 

def calculate_distance(lat1, lon1, lat2, lon2):

    R = 6371  # Earth's radius in kilometers

    # Convert all latitude and longitude values from degrees to radians
    lat1 = radians(lat1)
    lon1 = radians(lon1)
    lat2 = radians(lat2)
    lon2 = radians(lon2)

    # Calculate the difference between the two latitude and longitude values
    dlat = lat2 - lat1
    dlon = lon2 - lon1

    # Apply the Haversine formula to calculate the squared half-chord distance
    a = sin(dlat / 2)**2 + cos(lat1) * cos(lat2) * sin(dlon / 2)**2

    # Calculate the central angle between the two geographical points
    c = 2 * atan2(sqrt(a), sqrt(1 - a))

    # Multiply the central angle by Earth's radius to get the distance in kilometers
    distance = R * c

    # Return the calculated distance
    return distance


def assign_department(db: Session, title: str, description: str, category: str):

    departments = db.query(models.Department).all()

    if not departments:
        return None

    complaint_text = f"""
    Title: {title}
    Description: {description}
    Category: {category}
    """

    department_responsibilities = {
        "municipal civic services, local roads, footpaths, sanitation and waste collection":
            "Greater Hyderabad Municipal Corporation (GHMC)",

        "municipal civic services in Cyberabad, local roads, sanitation and drainage":
            "Cyberabad Municipal Corporation (CMC)",

        "municipal civic services in Malkajgiri, local roads, sanitation and drainage":
            "Malkajgiri Municipal Corporation (MMC)",

        "drinking water supply, water pipeline leaks, water quality and sewerage":
            "Hyderabad Metropolitan Water Supply and Sewerage Board (HMWSSB)",

        "electricity distribution, streetlight electrical faults, public lighting, power failures, electrical poles and transformers":
          "Telangana Southern Power Distribution Company Limited (TGSPDCL)",

        "protection of lakes, nalas, parks, government land and public assets":
            "Hyderabad Disaster Response and Asset Protection Agency (HYDRAA)",

        "industrial pollution, factory emissions, hazardous waste and environmental regulatory violations":
            "Telangana State Pollution Control Board (TSPCB)",

        "maintenance of state roads, bridges and government buildings":
            "Telangana Roads and Buildings Department (R&B)",

        "maintenance and management of national highways":
            "National Highways Authority of India (NHAI)",

        "metropolitan planning, land use and development infrastructure":
            "Hyderabad Metropolitan Development Authority (HMDA)",

        "irrigation canals, reservoirs and irrigation infrastructure":
            "Telangana Irrigation and Command Area Development Department",

        "groundwater monitoring, assessment and groundwater regulation":
            "Telangana Ground Water Department",

        "forest protection, forest land encroachment and protected vegetation":
            "Telangana Forest Department",

        "fire safety, fire emergencies and rescue operations":
            "Telangana Fire and Disaster Response Services",

        "traffic management, traffic safety and traffic signal problems":
            "Hyderabad and Cyberabad Traffic Police",

        "government land administration, land records and land encroachment":
            "Telangana Revenue Department"
    }

    # Map department names to their database IDs
    available_departments = {
        department.name.strip(): department.id
        for department in departments
    }

    # Keep only responsibilities whose departments exist in the database
    responsibility_to_id = {
        responsibility: available_departments[department_name]
        for responsibility, department_name in department_responsibilities.items()
        if department_name in available_departments
    }

    candidate_labels = list(responsibility_to_id.keys())

    # Avoid calling the model with an empty candidate list
    if not candidate_labels:
        return None

    result = classifier(
        complaint_text,
        candidate_labels=candidate_labels,
        hypothesis_template="This complaint concerns {}.",
        multi_label=False
    )

    print("\nDepartment Rankings:")

    for label, score in zip(result["labels"], result["scores"]):
        print(f"{label} -> {score:.4f}")

    best_label = result["labels"][0]

    # Return the corresponding PostgreSQL department ID
    return responsibility_to_id.get(best_label)
