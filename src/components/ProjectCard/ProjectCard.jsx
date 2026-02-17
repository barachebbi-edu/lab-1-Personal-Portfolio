import './ProjectCard.css';
function ProjectCard({ name , description, technologies }) {
    const handleMouseMove = (e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    };

    return (
        <div className="project-card" onMouseMove={handleMouseMove}>
            <h2>{name}</h2>
            <p>{description}</p>
            <h3>Technologies Used:</h3>
            <ul>
                {technologies.map((tech, index) => (
                    <li key={index}>{tech}</li>
                ))}
            </ul>
            </div>
    )
    }
export default ProjectCard;