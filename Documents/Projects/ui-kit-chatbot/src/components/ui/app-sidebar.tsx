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
import { Gem, Search, FilePlusCorner, FolderPlus } from "lucide-react";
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

      <SidebarGroup className="flex" />
      <SidebarContent>
        <Button className="flex items-center justify-between grid-cols-2 ">
          <div className="flex items-center gap-2.5 py-2">
            <FilePlusCorner size={90} />
            <h6>New Chat</h6>
          </div>
          <div>⌘C</div>
        </Button>
        <Button className="flex items-center justify-between grid-cols-2">
          <div className="flex items-center gap-2.5 py-2">
            <Search />
            <h6>Search Chats</h6>
          </div>
          <div>⌘C</div>
        </Button>
      </SidebarContent>

      <SidebarContent id="chat-history" className="grow-6">
        <Button className="flex justify-between">
          <span>Folders</span>
          <FolderPlus color="#7f22fe" strokeWidth={2} />
        </Button>

        <Button className="flex justify-between ">
          <span>Chat History</span> <div> </div>
        </Button>
      </SidebarContent>
      <SidebarGroup />

      <SidebarFooter className="grid-cols-1 gap-2 pb-5 ">
        <Button className="flex items-center justify-between grid-cols-2 ">
          <div className="flex items-center gap-2.5">
            <Gem className="text-[#697282]" />
            <span className="text-[#697282]">Go Premium Today</span>
          </div>
          <br />
          <h6> ›</h6>
        </Button>

        <NavUser user={userData} />
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
