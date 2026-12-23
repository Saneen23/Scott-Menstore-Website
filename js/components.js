import { createNavbar } from "../components/navbar.js";
import { createFooter } from "../components/footer.js";

document.getElementById("navbar").innerHTML = createNavbar();
document.getElementById("footer").innerHTML = createFooter();
document.dispatchEvent(new Event("componentsLoaded"));


