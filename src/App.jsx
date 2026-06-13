import { ToastContainer } from 'react-toastify';
import './App.css';
import AiModelSubscription from './components/AiModelSubscription/AiModelSubscription';
import Banner from './components/Banner/Banner';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';

function App() {

  return (
    <>
      <Navbar />

      <Banner />

      <AiModelSubscription />

      <ToastContainer
        position="top-center"
        autoClose={3000}
        theme="dark" />

      <Footer />
    </>
  );
};

export default App;
