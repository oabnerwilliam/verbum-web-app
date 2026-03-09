import { useLocation, useNavigate } from "react-router-dom"
import { FaMapLocationDot, FaCircleUser } from "react-icons/fa6"
import { colors } from "../styles/theme"
import { Divider } from "./ui/Divider"

export const Navbar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const isActive = (path: string) => location.pathname === path

  return (
    <div className="bg-background-default flex flex-col justify-center gap-4 pb-6">
      <Divider />
      <div className="flex flex-row justify-center items-center w-full">
        <div className="w-1/2 flex justify-center items-center">
          <button
            className="w-1/2 flex justify-center items-center"
            onClick={() => {
              if (location.pathname !== "/roadmap") {
                navigate("/roadmap")
              }
            }}
          >
            <FaMapLocationDot
              size={30}
              color={
                isActive("/roadmap")
                  ? colors.primary.default
                  : colors.text.primary
              }
            />
          </button>
        </div>
        <div className="w-1/2 flex justify-center items-center">
          <button
            className="w-1/2 flex justify-center items-center"
            onClick={() => {
              if (location.pathname !== "/profile") {
                navigate("/profile")
              }
            }}
          >
            <FaCircleUser
              size={30}
              color={
                isActive("/profile")
                  ? colors.primary.default
                  : colors.text.primary
              }
            />
          </button>
        </div>
      </div>
    </div>
  )
}
