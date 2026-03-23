import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  return (
    <div className="p-10 flex flex-col gap-4">
      <h1 className="text-2xl">Teste EcoMed</h1>

      <Button className="bg-[rgb(var(--eco-teal))] text-white">
        Botão EcoMed
      </Button>
    </div>
  )
}