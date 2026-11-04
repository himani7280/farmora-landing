import Topbar from "./Topbar";
import Navbar from "./Navbar";

export { Topbar, Navbar };

export default function Header() {
  return (
    <>
      <Topbar />
      <Navbar />
    </>
  );
}
