import './About.css'
import profileImage from '../../assets/Profile.JPG'

function About({ bio, skills }) {
    return(
        <div className="about">
            <img src={profileImage} alt="Profile Image" />
            <p>{bio}</p>
            <h3>Skills:</h3>
            <ul>
                {skills.map((skill, index) => (
                    <li key={index}>{skill}</li>
                ))}
            </ul>
        </div>
    )
}

export default About;
