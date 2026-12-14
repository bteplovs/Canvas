import { Routes, Route } from 'react-router';
import { Register } from './views/Register';
import { Login } from './views/Login';
import { Home } from './views/Home';

const App = () => {
   return (
     <>
       <div className='flex min-h-screen w-full items-center justify-center'>
         <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/home" element={ <Home />} />
         </Routes>
       </div>
      </>
   );
};

export default App;
