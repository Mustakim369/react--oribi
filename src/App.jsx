import {createBrowserRouter, createRoutesFromElements, Route, RouterProvider} from "react-router";
import HomeIndex from "./pages/Home/HomeIndex";
import ContactIndex from "./pages/Contact/ContactIndex";
import ShopIndex from "./pages/Shop/ShopIndex";



const router = createBrowserRouter(createRoutesFromElements(
    <Route element={<RootLayouts />} >
    <Route index element={<HomeIndex />} />
    <Route path="/Contact" element={<ContactIndex />} />
    <Route path="/Shop" element={<ShopIndex />} />
  </Route>
));


function App() {
  
  return (
    <RouterProvider router={router} />
  )
}

export default App
