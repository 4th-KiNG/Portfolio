import dynamic from "next/dynamic";

export { default as Header } from "./Header/Header";
export { default as Hero } from "./Hero/Hero";
export { default as About } from "./About/About";
export { default as Stack } from "./Stack/Stack";
export { default as Experience } from "./Experience/Experience";
export { default as Education } from "./Education/Education";
export { default as Contact } from "./Contact/Contact";
export { default as Footer } from "./Footer/Footer";

export const Sandbox = dynamic(() => import("./Sandbox/Sandbox"), { ssr: false });
