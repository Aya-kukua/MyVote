import { createBrowserRouter,RouterProvider } from "react-router"
import Login from "./pages/Login"
import Home from "./pages/Home"
import Registration from "./pages/Registration"
import PersonalInfo from "./pages/PersonalInfo"
import ElectionPage from "./pages/ElectionPage"
import Rules from "./pages/Rules"
import VotingPanel from "./pages/VotingPanel"



const myVoteRouter = createBrowserRouter(
  [
{path:'/', element:<Home/>},
{path:'/registration',element:<Registration/>},
{path:'/login',element:<Login/>},
{path:'/personalinfo', element:<PersonalInfo/>},
{path:'/electionpage', element:<ElectionPage/>},
{path:'/rules', element:<Rules/>},
{path:'/votingpanel', element:<VotingPanel/>},
  ]);


export default function App() {
  return (
    <>
     <RouterProvider router={myVoteRouter}/>
    
    </>
  
  );
}


