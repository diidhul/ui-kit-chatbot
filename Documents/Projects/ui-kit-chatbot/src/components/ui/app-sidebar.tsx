import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import Logo from "@/components/ui/Logo";
import { Button } from "./Button";
import { Gem, Search, FilePlusCorner } from "lucide-react";
import { NavUser } from "./nav-user";

// --- 1. DEFINISI PROPS NAVUSER ---
interface UserProps {
  name: string;
  email: string;
  avatar: string;
}
const userData: UserProps = {
  name: "Mario Gotze",
  email: "marioGotze@gmail.com",
  avatar: "/User_Profile.png",
};

const AppSidebar = () => {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex justify-between grid-cols-2">
          <Logo />
          <SidebarTrigger variant="secondary" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup />
        <SidebarContent className="gap-2">
          <Button
            variant="secondary"
            className="flex items-center justify-between grid-cols-2 "
          >
            <div className="flex items-center gap-2.5 py-2">
              <FilePlusCorner size={90} />
              <span>New Chat</span>
            </div>
            <div>⌘C</div>
          </Button>
          <Button
            variant="secondary"
            className="flex items-center justify-between grid-cols-2"
          >
            <div className="flex items-center gap-2.5 py-2">
              <Search />
              <span>Search Chats</span>
            </div>
            <div>⌘C</div>
          </Button>
        </SidebarContent>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter className="gap-0">
        <Button
          variant="secondary"
          className="flex items-center justify-between grid-cols-2 "
        >
          <div className="flex items-center gap-2.5">
            <Gem className="text-[#364153]" />
            <span>Go Premium Today</span>
          </div>
          <br />
          <h6> ›</h6>
        </Button>
        <br />
        <NavUser user={userData} />
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
