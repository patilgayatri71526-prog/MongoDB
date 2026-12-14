// 1. Create collection
db.createCollection("student")

// 2. Insert 5 student records
db.student.insertMany([
    {
        Student_Id: 1,
        Name: "Nidhi",
        Address: "Nagpur",
        contact_no: "9876543210",
        subjects: ["Python", "DBMS"],
        percentage: 85
    },
    {
        Student_Id: 2,
        Name: "Gayatri",
        Address: "Pune",
        contact_no: "9876543211",
        subjects: ["Java", "C++"],
        percentage: 65
    },
    {
        Student_Id: 3,
        Name: "Priya",
        Address: "Mumbai",
        contact_no: "9876543212",
        subjects: ["Python", "MongoDB"],
        percentage: 78
    },
    {
        Student_Id: 4,
        Name: "Arpita",
        Address: "Nashik",
        contact_no: "9876543213",
        subjects: ["C", "DBMS"],
        percentage: 60
    },
    {
        Student_Id: 5,
        Name: "Shreya",
        Address: "Nagpur",
        contact_no: "9876543214",
        subjects: ["Java", "Python"],
        percentage: 72
    }
])

// 3. Insert additional student with hobbies
db.student.insertOne({
    Student_Id: 6,
    Name: "Neha",
    Address: "Amravati",
    contact_no: "9876543215",
    subjects: ["Python", "SQL"],
    percentage: 88,
    hobbies: ["Dancing", "Singing", "Reading"]
})

// 4. Display all students
db.student.find()

// 5. Display students with percentage greater than 70
db.student.find({
    percentage: { $gt: 70 }
})

// 6. Update percentage of Student_Id 5
db.student.updateOne(
    { Student_Id: 5 },
    { $set: { percentage: 90 } }
)

// 7. Delete Student_Id 4
db.student.deleteOne({
    Student_Id: 4
})

// 8. Demonstrate save() equivalent using upsert
db.student.replaceOne(
    { Student_Id: 7 },
    {
        Student_Id: 7,
        Name: "Aditi",
        Address: "Wardha",
        contact_no: "9876543216",
        subjects: ["C++", "Python"],
        percentage: 75
    },
    { upsert: true }
)

// 9. Display final records
db.student.find()

// 10. Count documents
db.student.countDocuments()
