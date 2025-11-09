import logo from "@/assets/Logo.svg";
import logoBright from "@/assets/LogoBright.svg";

const Logo = ({ variant = "black" }: { variant?: "black" | "white" }) => {
  return (
    <div>
      <a href="/">
        <img
          src={variant === "black" ? logo : logoBright}
          alt="Company Logo"
          //   style={{ width: "92px", height: "24px" }}
        />
      </a>
    </div>
  );
};

export default Logo;
