import FormBox from '../../components/FormBox';
import HomeLayout from '../../components/HomeLayout';
import TogglePanel from '../../components/TogglePanel';
import { useState } from 'react';

function HomePage() {
  const [isRegisterActive, setIsRegisterActive] = useState(false);

  return (
    <HomeLayout>
      <div className={`container ${isRegisterActive ? "active" : ""}`}>
        <FormBox isRegisterActive={isRegisterActive} />
        <TogglePanel
          isRegisterActive={isRegisterActive}
          setIsRegisterActive={setIsRegisterActive}
        />
        <h1>Bienvenue!</h1>
      </div>
    </HomeLayout>
  );
}

export default HomePage;
