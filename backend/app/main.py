from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from . import models, schemas, services
from .database import engine, get_db


models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ReliefRoute API",
    description="AI-Powered Civic Grievance Management Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to ReliefRoute!",
        "status": "Backend is running"
    }


@app.post("/users", response_model=schemas.UserResponse)
def create_user(
    user: schemas.UserCreate,
    db: Session = Depends(get_db)
):
    new_user = models.User(**user.dict())

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user

@app.get("/users", response_model=list[schemas.UserResponse])
def get_users(db: Session = Depends(get_db)):

    users = db.query(models.User).all()

    return users

@app.get("/users/{user_id}", response_model=schemas.UserResponse)
def get_user(user_id: int, db: Session = Depends(get_db)):

    user = db.query(models.User).filter(
        models.User.id == user_id
    ).first()

    if user is None:
        raise HTTPException(
            status_code=404,
            detail=f"User with id {user_id} not found"
        )

    return user

@app.delete("/users/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db)
):

    db_user = db.query(models.User).filter(
        models.User.id == user_id
    )

    if db_user.first() is None:
        raise HTTPException(
            status_code=404,
            detail=f"User with id {user_id} not found"
        )

    db_user.delete(synchronize_session=False)

    db.commit()

    return {"message": "User deleted successfully"}

@app.put("/users/{user_id}", response_model=schemas.UserResponse)
def update_user(
    user_id: int,
    user: schemas.UserUpdate,
    db: Session = Depends(get_db)
):

    db_user = db.query(models.User).filter(
        models.User.id == user_id
    )

    if db_user.first() is None:
        raise HTTPException(
            status_code=404,
            detail=f"User with id {user_id} not found"
        )

    db_user.update(
        user.dict(exclude_unset=True),
        synchronize_session=False
    )

    db.commit()

    return db_user.first()

#Department end points
@app.post("/departments", response_model=schemas.DepartmentResponse)
def create_department(
    department: schemas.DepartmentCreate,
    db: Session = Depends(get_db)
):

    new_department = models.Department(**department.dict())

    db.add(new_department)
    db.commit()
    db.refresh(new_department)

    return new_department

@app.get("/departments", response_model=list[schemas.DepartmentResponse])
def get_departments(db: Session = Depends(get_db)):

    departments = db.query(models.Department).all()

    return departments

@app.get("/departments/{department_id}", response_model=schemas.DepartmentResponse)
def get_department(department_id: int, db: Session = Depends(get_db)):

    department = db.query(models.Department).filter(
        models.Department.id == department_id
    ).first()

    if department is None:
        raise HTTPException(
            status_code=404,
            detail=f"Department with id {department_id} not found"
        )

    return department

@app.put("/departments/{department_id}", response_model=schemas.DepartmentResponse)
def update_department(
    department_id: int,
    department: schemas.DepartmentUpdate,
    db: Session = Depends(get_db)
):

    db_department = db.query(models.Department).filter(
        models.Department.id == department_id
    )

    if db_department.first() is None:
        raise HTTPException(
            status_code=404,
            detail=f"Department with id {department_id} not found"
        )

    db_department.update(
        department.dict(exclude_unset=True),
        synchronize_session=False
    )

    db.commit()

    return db_department.first()

@app.delete("/departments/{department_id}")
def delete_department(
    department_id: int,
    db: Session = Depends(get_db)
):

    db_department = db.query(models.Department).filter(
        models.Department.id == department_id
    )

    if db_department.first() is None:
        raise HTTPException(
            status_code=404,
            detail=f"Department with id {department_id} not found"
        )

    db_department.delete(synchronize_session=False)

    db.commit()

    return {"message": "Department deleted successfully"}

#Complaints end points:


@app.post("/complaints", response_model=schemas.ComplaintResponse)
def create_complaint(
    complaint: schemas.ComplaintCreate,
    db: Session = Depends(get_db)
):
    # 1. Check whether the user exists, if user_id was provided
    if complaint.user_id is not None:
        user = db.query(models.User).filter(
            models.User.id == complaint.user_id
        ).first()

        if user is None:
            raise HTTPException(
                status_code=404,
                detail=f"User with id {complaint.user_id} not found"
            )

    # 2. Determine the complaint category using AI
    category = services.analyze_complaint(
        complaint.title,
        complaint.description
    )

    # 3. Search for an existing matching issue
    matching_issue = services.find_matching_issue(
        db,
        category,
        complaint.latitude,
        complaint.longitude
    )

    # 4. Create a new issue if no matching issue exists
    if matching_issue is None:

        # Assign the appropriate department using AI
        department_id = services.assign_department(
            db,
            complaint.title,
            complaint.description,
            category
        )

        new_issue = models.Issue(
            title=complaint.title,
            description=complaint.description,
            category=category,
            latitude=complaint.latitude,
            longitude=complaint.longitude,
            department_id=department_id
        )

        db.add(new_issue)
        db.flush()

        issue_id = new_issue.id

    else:
        # Reuse the existing issue and its department assignment
        issue_id = matching_issue.id

    # 5. Create the complaint and link it to the issue
    new_complaint = models.Complaint(
        title=complaint.title,
        description=complaint.description,
        category=category,
        latitude=complaint.latitude,
        longitude=complaint.longitude,
        user_id=complaint.user_id,
        issue_id=issue_id
    )

    db.add(new_complaint)
    db.commit()
    db.refresh(new_complaint)

    return new_complaint

@app.get("/complaints", response_model=list[schemas.ComplaintResponse])
def get_complaints(db: Session = Depends(get_db)):

    complaints = db.query(models.Complaint).all()

    return complaints


@app.get("/users/{user_id}/complaints", response_model=list[schemas.ComplaintResponse])
def get_user_complaints(
    user_id: int,
    db: Session = Depends(get_db)
):

    user = db.query(models.User).filter(
        models.User.id == user_id
    ).first()

    if user is None:
        raise HTTPException(
            status_code=404,
            detail=f"User with id {user_id} not found"
        )

    complaints = db.query(models.Complaint).filter(
        models.Complaint.user_id == user_id
    ).all()

    return complaints


@app.get("/complaints/{complaint_id}", response_model=schemas.ComplaintResponse)
def get_complaint(
    complaint_id: int,
    db: Session = Depends(get_db)
):

    complaint = db.query(models.Complaint).filter(
        models.Complaint.id == complaint_id
    ).first()

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail=f"Complaint with id {complaint_id} not found"
        )

    return complaint


#issues endpoints
@app.get("/issues", response_model=list[schemas.IssueResponse])
def get_issues(db: Session = Depends(get_db)):

    issues = db.query(models.Issue).all()

    return issues

@app.get("/issues/{issue_id}", response_model=schemas.IssueResponse)
def get_issue(
    issue_id: int,
    db: Session = Depends(get_db)
):

    issue = db.query(models.Issue).filter(
        models.Issue.id == issue_id
    ).first()

    if issue is None:
        raise HTTPException(
            status_code=404,
            detail=f"Issue with id {issue_id} not found"
        )

    return issue



@app.put("/issues/{issue_id}", response_model=schemas.IssueResponse)
def update_issue(
    issue_id: int,
    issue: schemas.IssueUpdate,
    db: Session = Depends(get_db)
):
    # Find the issue
    db_issue = db.query(models.Issue).filter(
        models.Issue.id == issue_id
    )

    if db_issue.first() is None:
        raise HTTPException(
            status_code=404,
            detail=f"Issue with id {issue_id} not found"
        )

    # Get the provided update fields
    update_data = issue.dict(exclude_unset=True)

    # Get the current status
    current_status = db_issue.first().status

    # Define allowed status transitions
    allowed_transitions = {
        "reported": ["in_progress"],
        "in_progress": ["resolved"],
        "resolved": []
    }

    # Get the requested new status
    new_status = update_data.get("status")

    # Validate the status transition
    if new_status is not None and new_status != current_status:
        if new_status not in allowed_transitions[current_status]:
            raise HTTPException(
                status_code=400,
                detail=f"Cannot change status from {current_status} to {new_status}"
            )

    # Check whether the department exists
    if update_data.get("department_id") is not None:
        department = db.query(models.Department).filter(
            models.Department.id == update_data["department_id"]
        ).first()

        if department is None:
            raise HTTPException(
                status_code=404,
                detail="Department not found"
            )

    # Update the issue
    db_issue.update(
        update_data,
        synchronize_session=False
    )

    # Resolve all complaints linked to this issue
    if new_status == "resolved":
        db.query(models.Complaint).filter(
            models.Complaint.issue_id == issue_id
        ).update(
            {"status": "resolved"},
            synchronize_session=False
        )

    # Save changes
    db.commit()

    return db_issue.first()




