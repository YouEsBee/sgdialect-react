import {Link} from 'react-router-dom';

export default function ContributePage() {
    return (
        <>
        <h1>How Can I Contribute?</h1>
        <p>Know either one of the Singaporean Chinese dialects?<br/>Have brilliant ideas on making our website better?<br/>Expert on web dev?</p>
        <p><b>You can help!</b></p>
        <p>The dialect guru? Help improve our dictionary!<br/>For the other experts, visit our Github page to learn more!</p>
        <div className="btn-improve-div">
            <Link className="btn-improve-dict container-theme text-theme" to="/modify">Improve Dictionary</Link>
            <a className="btn-improve-dict container-theme text-theme" target="_blank" href="https://github.com/YouEsBee/sgdialect-react">Project Github</a>
        </div>
        </>
    );
};