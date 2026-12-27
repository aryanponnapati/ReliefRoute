
from app.database import SessionLocal
from app.services import assign_department
from app.models import Department


db = SessionLocal()

test_cases = [

    # HMWSSB - Water and sewerage
    {
        "title": "Water pipeline leaking",
        "description": "A drinking water pipeline is leaking continuously near our house.",
        "category": "Water leakage",
        "expected": "Hyderabad Metropolitan Water Supply and Sewerage Board (HMWSSB)"
    },
    {
        "title": "No water supply",
        "description": "Our residential area has not received drinking water for three days.",
        "category": "Water supply disruption",
        "expected": "Hyderabad Metropolitan Water Supply and Sewerage Board (HMWSSB)"
    },
    {
        "title": "Low water pressure",
        "description": "Water is coming from our taps at extremely low pressure.",
        "category": "Low water pressure",
        "expected": "Hyderabad Metropolitan Water Supply and Sewerage Board (HMWSSB)"
    },
    {
        "title": "Sewage overflow",
        "description": "Sewage is overflowing from the underground sewer line onto the street.",
        "category": "Sewage overflow",
        "expected": "Hyderabad Metropolitan Water Supply and Sewerage Board (HMWSSB)"
    },
    {
        "title": "Broken water pipeline",
        "description": "An underground public water supply pipeline has burst and water is flooding the road.",
        "category": "Broken water pipelines",
        "expected": "Hyderabad Metropolitan Water Supply and Sewerage Board (HMWSSB)"
    },

    # TGSPDCL - Electricity
    {
        "title": "Streetlight not working",
        "description": "The streetlight outside our house has not worked for three nights.",
        "category": "Streetlight failure",
        "expected": "Telangana Southern Power Distribution Company Limited (TGSPDCL)"
    },
    {
        "title": "Exposed electrical wires",
        "description": "Live electrical wires are hanging dangerously from an electricity pole.",
        "category": "Exposed electrical wires",
        "expected": "Telangana Southern Power Distribution Company Limited (TGSPDCL)"
    },
    {
        "title": "Power outage",
        "description": "Our neighbourhood has been without electricity since yesterday.",
        "category": "Power supply disruption",
        "expected": "Telangana Southern Power Distribution Company Limited (TGSPDCL)"
    },
    {
        "title": "Damaged transformer",
        "description": "A distribution transformer is damaged and making unusual noises.",
        "category": "Damaged transformers",
        "expected": "Telangana Southern Power Distribution Company Limited (TGSPDCL)"
    },
    {
        "title": "Electricity pole fallen",
        "description": "An electricity distribution pole has fallen onto the roadside.",
        "category": "Fallen electric poles",
        "expected": "Telangana Southern Power Distribution Company Limited (TGSPDCL)"
    },

    # TSPCB - Pollution
    {
        "title": "Factory causing air pollution",
        "description": "A nearby factory is releasing thick smoke into the residential area.",
        "category": "Air pollution",
        "expected": "Telangana State Pollution Control Board (TSPCB)"
    },
    {
        "title": "Industrial water pollution",
        "description": "A factory is releasing contaminated industrial wastewater into a nearby water body.",
        "category": "Water pollution",
        "expected": "Telangana State Pollution Control Board (TSPCB)"
    },
    {
        "title": "Industrial waste dumping",
        "description": "A manufacturing facility is illegally dumping hazardous industrial waste.",
        "category": "Hazardous waste",
        "expected": "Telangana State Pollution Control Board (TSPCB)"
    },
    {
        "title": "Factory smoke",
        "description": "Black smoke is continuously coming out of a factory chimney.",
        "category": "Industrial emissions",
        "expected": "Telangana State Pollution Control Board (TSPCB)"
    },

    # Traffic Police
    {
        "title": "Traffic signal not working",
        "description": "The traffic signal at a busy junction is not functioning.",
        "category": "Damaged traffic signals",
        "expected": "Hyderabad and Cyberabad Traffic Police"
    },
    {
        "title": "Traffic congestion",
        "description": "Traffic congestion is being caused by vehicles blocking a major junction.",
        "category": "Traffic congestion caused by infrastructure",
        "expected": "Hyderabad and Cyberabad Traffic Police"
    },
    {
        "title": "Road obstruction",
        "description": "Vehicles are illegally parked and blocking the movement of traffic.",
        "category": "Parking obstruction",
        "expected": "Hyderabad and Cyberabad Traffic Police"
    },
    {
        "title": "Traffic safety issue",
        "description": "A busy junction has become dangerous because traffic is not being regulated.",
        "category": "Traffic management",
        "expected": "Hyderabad and Cyberabad Traffic Police"
    },

    # HYDRAA - Public assets
    {
        "title": "Lake encroachment",
        "description": "Buildings are being illegally constructed inside the boundary of a public lake.",
        "category": "Encroachment on lake boundaries",
        "expected": "Hyderabad Disaster Response and Asset Protection Agency (HYDRAA)"
    },
    {
        "title": "Nala encroachment",
        "description": "A private construction is blocking a public drainage channel.",
        "category": "Encroachment on drainage channels",
        "expected": "Hyderabad Disaster Response and Asset Protection Agency (HYDRAA)"
    },
    {
        "title": "Public park encroachment",
        "description": "A portion of a public park has been illegally occupied for private construction.",
        "category": "Encroachment on public parks",
        "expected": "Hyderabad Disaster Response and Asset Protection Agency (HYDRAA)"
    },

    # NHAI - National highways
    {
        "title": "National highway pothole",
        "description": "A large pothole has developed on a National Highway section maintained by NHAI.",
        "category": "Potholes",
        "expected": "National Highways Authority of India (NHAI)"
    },
    {
        "title": "Highway damage",
        "description": "The surface of an NHAI-maintained National Highway is severely damaged.",
        "category": "Damaged road surfaces",
        "expected": "National Highways Authority of India (NHAI)"
    },

    # Roads and Buildings
    {
        "title": "State road damaged",
        "description": "A state highway maintained by the Roads and Buildings Department has developed large cracks.",
        "category": "Damaged road surfaces",
        "expected": "Telangana Roads and Buildings Department (R&B)"
    },
    {
        "title": "Government bridge damaged",
        "description": "A bridge maintained by the state Roads and Buildings Department has structural damage.",
        "category": "Damaged bridges",
        "expected": "Telangana Roads and Buildings Department (R&B)"
    },

    # Municipal corporations
    {
        "title": "Garbage not collected",
        "description": "Garbage has been piling up for several days in a GHMC residential locality.",
        "category": "Poor waste collection",
        "expected": "Greater Hyderabad Municipal Corporation (GHMC)"
    },
    {
        "title": "Damaged footpath",
        "description": "The footpath in a GHMC neighbourhood is badly damaged and unsafe for pedestrians.",
        "category": "Damaged footpaths",
        "expected": "Greater Hyderabad Municipal Corporation (GHMC)"
    },
    {
        "title": "Overflowing dustbin",
        "description": "Public dustbins in a GHMC locality have been overflowing for several days.",
        "category": "Overflowing public dustbins",
        "expected": "Greater Hyderabad Municipal Corporation (GHMC)"
    },
    {
        "title": "Garbage in Cyberabad",
        "description": "Waste collection has not taken place in a residential locality under Cyberabad Municipal Corporation.",
        "category": "Poor waste collection",
        "expected": "Cyberabad Municipal Corporation (CMC)"
    },
    {
        "title": "Damaged road in Cyberabad",
        "description": "A local municipal road in Cyberabad has developed several potholes.",
        "category": "Potholes",
        "expected": "Cyberabad Municipal Corporation (CMC)"
    },
    {
        "title": "Garbage in Malkajgiri",
        "description": "Garbage collection has stopped in a residential locality under Malkajgiri Municipal Corporation.",
        "category": "Poor waste collection",
        "expected": "Malkajgiri Municipal Corporation (MMC)"
    },
    {
        "title": "Damaged footpath in Malkajgiri",
        "description": "A municipal footpath in Malkajgiri is broken and difficult for pedestrians to use.",
        "category": "Damaged footpaths",
        "expected": "Malkajgiri Municipal Corporation (MMC)"
    },

    # HMDA
    {
        "title": "Unauthorised development layout",
        "description": "A developer is carrying out an unauthorised layout development in an HMDA planning area.",
        "category": "Illegal development",
        "expected": "Hyderabad Metropolitan Development Authority (HMDA)"
    },
    {
        "title": "Planning violation",
        "description": "A development project is violating approved metropolitan land-use planning regulations.",
        "category": "Land use violation",
        "expected": "Hyderabad Metropolitan Development Authority (HMDA)"
    },

    # Irrigation Department
    {
        "title": "Irrigation canal damaged",
        "description": "A government irrigation canal has developed cracks and is leaking water.",
        "category": "Damaged irrigation canal",
        "expected": "Telangana Irrigation and Command Area Development Department"
    },
    {
        "title": "Reservoir infrastructure damage",
        "description": "A structure belonging to a government irrigation reservoir is damaged.",
        "category": "Irrigation infrastructure damage",
        "expected": "Telangana Irrigation and Command Area Development Department"
    },

    # Ground Water Department
    {
        "title": "Groundwater monitoring issue",
        "description": "A groundwater monitoring installation is damaged and needs inspection.",
        "category": "Groundwater monitoring",
        "expected": "Telangana Ground Water Department"
    },
    {
        "title": "Groundwater assessment",
        "description": "A groundwater assessment is required to investigate falling groundwater levels.",
        "category": "Groundwater assessment",
        "expected": "Telangana Ground Water Department"
    },

    # Forest Department
    {
        "title": "Forest land encroachment",
        "description": "Private construction is taking place illegally on protected forest land.",
        "category": "Forest land encroachment",
        "expected": "Telangana Forest Department"
    },
    {
        "title": "Protected trees damaged",
        "description": "Protected vegetation inside a forest area has been illegally destroyed.",
        "category": "Forest protection",
        "expected": "Telangana Forest Department"
    },

    # Fire and Disaster Response
    {
        "title": "Building fire",
        "description": "A residential building is on fire and emergency fire services are required.",
        "category": "Fire emergency",
        "expected": "Telangana Fire and Disaster Response Services"
    },
    {
        "title": "Fire safety violation",
        "description": "A commercial building has serious fire safety violations and lacks proper emergency exits.",
        "category": "Fire safety",
        "expected": "Telangana Fire and Disaster Response Services"
    },

    # Revenue Department
    {
        "title": "Government land occupied",
        "description": "A private individual has illegally occupied government land.",
        "category": "Illegal occupation of government land",
        "expected": "Telangana Revenue Department"
    },
    {
        "title": "Government land records issue",
        "description": "There is an incorrect entry in the official records relating to government land.",
        "category": "Land records",
        "expected": "Telangana Revenue Department"
    },

    # Additional mixed civic complaints
    {
        "title": "Public garbage burning",
        "description": "A pile of public waste is being openly burned, creating smoke and environmental concerns.",
        "category": "Open garbage burning",
        "expected": "Telangana State Pollution Control Board (TSPCB)"
    },
    {
        "title": "Water contamination",
        "description": "Drinking water supplied through the public pipeline has an unusual colour and smell.",
        "category": "Contaminated drinking water",
        "expected": "Hyderabad Metropolitan Water Supply and Sewerage Board (HMWSSB)"
    },
    {
        "title": "Damaged public toilet",
        "description": "A public toilet in a GHMC locality is damaged and unusable.",
        "category": "Damaged public toilets",
        "expected": "Greater Hyderabad Municipal Corporation (GHMC)"
    },
    {
        "title": "Fallen tree",
        "description": "A large tree has fallen and is blocking a public road in a GHMC locality.",
        "category": "Fallen trees",
        "expected": "Greater Hyderabad Municipal Corporation (GHMC)"
    },
    {
        "title": "Government land encroachment",
        "description": "Someone has illegally occupied a government-owned plot and constructed a boundary wall.",
        "category": "Illegal occupation of government land",
        "expected": "Telangana Revenue Department"
    },
    {
        "title": "National highway road sign",
        "description": "A mandatory road sign is missing from an NHAI-maintained National Highway.",
        "category": "Missing road signs",
        "expected": "National Highways Authority of India (NHAI)"
    },
    {
        "title": "Industrial hazardous waste",
        "description": "A factory is storing and disposing of hazardous industrial chemicals without proper environmental controls.",
        "category": "Hazardous waste",
        "expected": "Telangana State Pollution Control Board (TSPCB)"
    }
]


try:

    departments = db.query(Department).all()

    department_lookup = {
        department.id: department.name
        for department in departments
    }

    correct = 0
    failed = 0

    print("\nRELIEFROUTE - DEPARTMENT ASSIGNMENT EVALUATION")
    print("=" * 65)
    print("Total test cases:", len(test_cases))

    for index, test in enumerate(test_cases, start=1):

        print("\n" + "-" * 65)
        print(f"TEST {index}: {test['title']}")

        department_id = assign_department(
            db,
            title=test["title"],
            description=test["description"],
            category=test["category"]
        )

        actual = department_lookup.get(department_id, "No department assigned")
        expected = test["expected"]

        print("Expected:", expected)
        print("Actual:  ", actual)

        if actual == expected:
            correct += 1
            print("RESULT: CORRECT")
        else:
            failed += 1
            print("RESULT: INCORRECT")

    total = len(test_cases)
    accuracy = (correct / total) * 100

    print("\n" + "=" * 65)
    print("FINAL EVALUATION")
    print("=" * 65)

    print("Total tests:", total)
    print("Correct:", correct)
    print("Incorrect:", failed)
    print(f"Pass rate: {accuracy:.2f}%")

    if accuracy >= 75:
        print("\nTARGET ACHIEVED!")
    else:
        print("\nTARGET NOT ACHIEVED.")

finally:
    db.close()

