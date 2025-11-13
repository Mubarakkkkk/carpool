// import React, { useEffect, useState } from 'react'
// import { Link } from 'react-router-dom'

// export const StudentReg = () => {

//   const newRegisteredStudent = JSON.parse(localStorage.getItem('student_details')) || [];
  

//   /// Selection for the service type 
//   const placeHolder = {
    
//       comDPT: [
//         { value: 'COM'},
//         { value: 'SWD'},
//         { value: 'CYS'},
//         { value: 'AIT'},
//         { value: 'NCC'},
//       ],
//       department: [
       
//         { value: 'ME'},
//         { value: 'Computer Engineering'},
//         { value: 'CE'},
//         { value: 'URP'},
//         { value: 'Building Tech'},
//         { value: 'Architecture'},
//         { value: 'QS'},
//         { value: 'Estate Management'},
        
//       ],

//       faculty: [
//         {value: 'School Of Computing'},
//         {value: 'Engineering'},
//         {value: 'Environmental'}
//       ]
    
//     };

//   const [studentDetails, setStudentDetails] = useState(
//     {
//       surname: '',
//       firstname: '',
//       matric_no: '',
//       faculty: '',
//       department: '',
//     }
//   )

//   const [particularDPT, setParticularDPT] = useState([])

//   // useEffect(() => {
//   //   if(studentDetails.faculty === 'School Of Computing') {
//   //     const schoolOf = placeHolder.comDPT.map((dpt) => dpt.value)
//   //     setParticularDPT(schoolOf); 
//   //   }
//   //   else {
//   //     setParticularDPT([])
//   //   }
//   // }, [studentDetails.faculty]);

//   useEffect(() => {
//     switch (studentDetails.faculty) {
//       case 'School Of Computing':
//         setParticularDPT(placeHolder.comDPT.map(dpt => dpt.value));
//         break;
//       case 'Engineering':
//       case 'Environmental':
//         setParticularDPT(placeHolder.department.map(dpt => dpt.value));
//         break;
//       default:
//         setParticularDPT([]);
//     }
//   }, [studentDetails.faculty]);
  
//   const handleStudentDetailsChange = (e) => {
//     setStudentDetails({ ...studentDetails, [e.target.name]: e.target.value });
//   }

//   const handleSubmitStudentDetails = (evt) => {
//     evt.preventDefault();

//     if(!studentDetails.surname ||
//       !studentDetails.firstname ||
//       !studentDetails.matric_no ||
//       !studentDetails.faculty ||
//       !studentDetails.department
//     ) {
//       alert('Sorry! did do you notice that you leave field empty');
//       return;
//     }
    
//     const saveStudentDetails = {
//       surname: studentDetails.surname,
//       firstname: studentDetails.firstname,
//       matric_no: studentDetails.matric_no,
//       faculty: studentDetails.faculty,
//       department: studentDetails.department
//     }

//     newRegisteredStudent.push(saveStudentDetails);

//     localStorage.setItem('student_details', JSON.stringify(newRegisteredStudent)) || [];

//     alert('Student Details Saved Successfully');

//     setStudentDetails(
//       {
//         surname: '',
//         firstname: '',
//         matric_no: '',
//         faculty: '',
//         department: '',
//      }
//     )
//   }
// //localStorage.removeItem('student_details');

//   return (
//     <div className = "student">
//       <form onSubmit={handleSubmitStudentDetails} className = "student__form">
//         <header className = "student__header">
//           <h2 className = "student__h2 center-text txt-lg">Student Registration Form</h2>
//         </header>
//         <div className = "student__details">
//             <label htmlFor="surname" className = "student__label">Surname</label>
//             <input type="text" name="surname" id="surname" className = "student__input" onChange={handleStudentDetailsChange} value={studentDetails.surname} />
//         </div>
//         <div className = "student__details">
//             <label htmlFor="fullname" className = "student__label">Firstname</label>
//             <input type="text" name="firstname" id="fullname" className = "student__input" onChange={handleStudentDetailsChange} value={studentDetails.firstname} />
//         </div>
//         <div className = "student__details">
//             <label htmlFor="plateno" className = "student__label">Matric No</label>
//             <input type="text" name="matric_no" id="plateno" className = "student__input" onChange={handleStudentDetailsChange} value={studentDetails.matric_no} />
//         </div>
//         <div className = "student__details">
//             <label htmlFor="regdate" className = "student__label">Faculty</label>
//             <select name = "faculty" className = "student__input" onChange={handleStudentDetailsChange} value={studentDetails.faculty}>
//               <option>Select Faculty</option>
//               {
//                 placeHolder.faculty.map( (item) => (
//                   <option value = {item.value} key = {item.value}>{item.value}</option>
//                 ) )
//               }
//             </select>
//         </div>
//         <div className = "student__details">
//             <label htmlFor="address" className = "student__label">Department</label>
//             <select name = "department" className = "student__input" onChange={handleStudentDetailsChange} value={studentDetails.department}>
//               <option>Select Department</option>
//               {
//                 particularDPT.map( (item) => (
//                   <option value = {item.value} key = {item.value}>{item.value}</option>
//                 ) )
//               }
//             </select>
//         </div>
//         <div className = "student__details center-text">
//             <button type = "submit" className = "student__submit-btn">Sign Up</button>
//             <button type = "button" className = "student__back-btn"><Link to = "/" className = "student__link">Back To Login</Link></button>
//         </div>
//       </form>
//     </div>
//   )
// }

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export const StudentReg = () => {
  const storedStudents = JSON.parse(localStorage.getItem('student_details')) || [];

  const placeHolder = {
    comDPT: [
      { value: 'COM' },
      { value: 'SWD' },
      { value: 'CYS' },
      { value: 'AIT' },
      { value: 'NCC' },
    ],
    department: [
      { value: 'ME' },
      { value: 'Computer Engineering' },
      { value: 'CE' },
      { value: 'URP' },
      { value: 'Building Tech' },
      { value: 'Architecture' },
      { value: 'QS' },
      { value: 'Estate Management' },
    ],
    faculty: [
      { value: 'School Of Computing' },
      { value: 'Engineering' },
      { value: 'Environmental' },
    ],
  };

  const [studentDetails, setStudentDetails] = useState({
    surname: '',
    firstname: '',
    matric_no: '',
    faculty: '',
    department: '',
  });

  const [particularDPT, setParticularDPT] = useState([]);

  useEffect(() => {
    switch (studentDetails.faculty) {
      case 'School Of Computing':
        setParticularDPT(placeHolder.comDPT.map((dpt) => dpt.value));
        break;
      case 'Engineering':
      case 'Environmental':
        setParticularDPT(placeHolder.department.map((dpt) => dpt.value));
        break;
      default:
        setParticularDPT([]);
    }
  }, [studentDetails.faculty]);

  const handleStudentDetailsChange = (e) => {
    setStudentDetails({ ...studentDetails, [e.target.name]: e.target.value });
  };

  const handleSubmitStudentDetails = (evt) => {
    evt.preventDefault();

    if (
      !studentDetails.surname ||
      !studentDetails.firstname ||
      !studentDetails.matric_no ||
      !studentDetails.faculty ||
      !studentDetails.department
    ) {
      alert('Please fill in all required fields before submitting.');
      return;
    }

    const newStudent = { ...studentDetails };
    storedStudents.push(newStudent);

    localStorage.setItem('student_details', JSON.stringify(storedStudents));

    alert('Student Details Saved Successfully');

    setStudentDetails({
      surname: '',
      firstname: '',
      matric_no: '',
      faculty: '',
      department: '',
    });
  };

  return (
    <div className="student">
      <form onSubmit={handleSubmitStudentDetails} className="student__form">
        <header className="student__header">
          <h2 className="student__h2 center-text txt-lg">
            Student Registration Form
          </h2>
        </header>

        <div className="student__details">
          <label htmlFor="surname" className="student__label">Surname</label>
          <input
            type="text"
            name="surname"
            id="surname"
            className="student__input"
            onChange={handleStudentDetailsChange}
            value={studentDetails.surname}
          />
        </div>

        <div className="student__details">
          <label htmlFor="firstname" className="student__label">Firstname</label>
          <input
            type="text"
            name="firstname"
            id="firstname"
            className="student__input"
            onChange={handleStudentDetailsChange}
            value={studentDetails.firstname}
          />
        </div>

        <div className="student__details">
          <label htmlFor="matric_no" className="student__label">Matric No</label>
          <input
            type="text"
            name="matric_no"
            id="matric_no"
            className="student__input"
            onChange={handleStudentDetailsChange}
            value={studentDetails.matric_no}
          />
        </div>

        <div className="student__details">
          <label htmlFor="faculty" className="student__label">Faculty</label>
          <select
            name="faculty"
            className="student__input"
            onChange={handleStudentDetailsChange}
            value={studentDetails.faculty}
          >
            <option value="" disabled>Select Faculty</option>
            {placeHolder.faculty.map((item) => (
              <option value={item.value} key={item.value}>{item.value}</option>
            ))}
          </select>
        </div>

        <div className="student__details">
          <label htmlFor="department" className="student__label">Department</label>
          <select
            name="department"
            className="student__input"
            onChange={handleStudentDetailsChange}
            value={studentDetails.department}
          >
            <option value="" disabled>Select Department</option>
            {particularDPT.map((dept) => (
              <option value={dept} key={dept}>{dept}</option>
            ))}
          </select>
        </div>

        <div className="student__details center-text">
          <button type="submit" className="student__submit-btn">Sign Up</button>
          <button type="button" className="student__back-btn">
            <Link to="/" className="student__link">Back To Login</Link>
          </button>
        </div>
      </form>
    </div>
  );
};

