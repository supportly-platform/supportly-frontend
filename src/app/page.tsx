import { redirect } from "next/navigation";
import { routes } from "@/libs/utils";

function Home() {
  redirect(`${routes.auth.login}`);
}

export default Home;
