import { useSelector } from 'react-redux';
import { selectUser } from '../redux/features/authSlice';
import ThreeScene from '../three/scene';

const Landing = () => {
  const user = useSelector(selectUser);

  return (
    < ThreeScene />
  );
};

export default Landing;
