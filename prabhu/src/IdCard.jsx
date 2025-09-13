function identityCard({ Name, course, bgroup, dob }) {
    return (
        <div>
            <p>{Name}</p>
            <p>Course : {course}</p>
            <p>Blood Group : {bgroup}</p>
            <p>Date of Birth : {dob}</p>
        </div>
    )
}

export default identityCard