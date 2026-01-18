import {Link} from 'react-router-dom';

const ContributeButton = () => {
    return (
        <Link to="/contribute" className="btn-contribute container-theme text-theme">Contribute 🖐</Link>
    );
};

export default ContributeButton;