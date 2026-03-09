export default function ProfileScreen() {
  return (
    <div className="flex-1 bg-background-default pt-4">
      <div className="flex-1 px-6 pt-6 gap-6 flex flex-col justify-center items-center">
        <div className="flex flex-row items-center gap-4">
          <div className="w-[72px] h-[72px] rounded-[36px] bg-surface-elevated flex justify-center items-center">
            <span className="font-sans text-[28px] font-bold text-text-primary">
              A
            </span>
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <h2 className="font-sans text-[24px] font-bold text-text-primary">
              Abner William
            </h2>
            <p className="font-sans text-caption font-normal text-text-secondary">
              abner@verbum.app
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 w-full">
          <h3 className="font-sans text-[18px] font-semibold text-text-primary">
            Sobre
          </h3>
          <p className="font-sans text-body font-normal text-text-secondary leading-6">
            Estudante dedicado, focado em fortalecer o vocabulário e manter uma
            rotina de leitura diária.
          </p>
        </div>

        <div className="flex flex-col gap-2 w-full">
          <h3 className="font-sans text-[18px] font-semibold text-text-primary">
            Detalhes
          </h3>
          <div className="bg-surface-default rounded-md p-4 gap-2 flex flex-col w-full">
            <div className="flex flex-row justify-between items-center">
              <span className="font-sans text-caption font-normal text-text-secondary">
                Nível atual
              </span>
              <span className="font-sans text-body font-semibold text-text-primary">
                Intermediário
              </span>
            </div>
            <div className="flex flex-row justify-between items-center">
              <span className="font-sans text-caption font-normal text-text-secondary">
                Meta semanal
              </span>
              <span className="font-sans text-body font-semibold text-text-primary">
                4 lições
              </span>
            </div>
            <div className="flex flex-row justify-between items-center">
              <span className="font-sans text-caption font-normal text-text-secondary">
                Idioma
              </span>
              <span className="font-sans text-body font-semibold text-text-primary">
                Português
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
