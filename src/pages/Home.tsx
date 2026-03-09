import { useNavigate } from "react-router-dom"
import { Button } from "@/core/components/ui/Button"

export default function HomeScreen() {
  const navigate = useNavigate()
  
  return (
    <div className="flex-1 bg-background-default">
      <div className="w-full px-6 flex-1 flex flex-col justify-center items-center gap-6">
        <div className="flex flex-col items-center justify-center">
          <h1 className="font-sans text-[80px] font-bold text-primary-default text-center">
            VERBUM
          </h1>
          <p className="font-sans text-body font-normal text-text-primary text-center">
            O seu app de estudo bíblico!
          </p>
        </div>
        <Button variant="secondary" onClick={() => navigate("/roadmap")}>
          Começar agora
        </Button>
      </div>
    </div>
  )
}
