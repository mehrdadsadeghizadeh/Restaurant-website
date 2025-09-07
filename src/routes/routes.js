import Home from "../pages/home/Home";
import Menu from "../pages/menu/Menu";
import Product from "../pages/product/Product";
import Cart from "../pages/cart/Cart";
import Ligin from "../pages/login/Login";
import Signup from "../pages/signup/Signup";
import TableReservation from "../pages/tableReservation/TableReservation";
import NotFound from "../pages/notFound/NotFound";

const routes = [
  { path: "/", element: <Home /> },
  { path: "/menu", element: <Menu /> },
  { path: "/product/:productName/:id", element: <Product /> },
  { path: "/cart", element: <Cart /> },
  { path: "/tablereservation", element: <TableReservation /> },
  { path: "/login", element: <Ligin /> },
  { path: "/signup", element: <Signup /> },
  { path: "*", element: <NotFound /> },
];

export default routes;
