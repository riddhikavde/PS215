import { useState } from "react";
export const UseState = () =>
{
    const[name,setName] = useState();
    const[course,setCourse] = useState();
    const[mob,setMobile] = useState();
    const[email,setEmail] = useState();
    return <div>
        <table border="1">
                <caption>My details</caption>
                <tr>
                    <td>Name </td>
                    <td>{name}</td>
                    
                </tr>
                <tr>
                    <td>Email</td>
                    <td>{email}</td>
                    
                </tr>

                <tr>
                    <td>Mob No</td>
                    <td>{mob}</td>
                    
                </tr>
                <tr>
                    <td>Course</td>
                    <td>{course}</td>
                    
                </tr>
                
        </table>
    <button onClick={()=>{setName("Riddhi");setEmail("riddhi.kavde@gmail.com");setMobile("12345678");setCourse("Java")}}>Click</button>
    </div>
}