import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className='flex flex-col justify-center items-center max-w-160 min-h-dvh px-5 mx-auto border border-blue-900'>
			<h1 className='bg-blue-900 w-full sm:w-140 text-center text-3xl text-blue-300 pt-1.5 pb-3 px-5 rounded-md font-light'>World Discovery Quiz</h1>
      <Outlet />
    </div>
  );
};

export default Layout;
