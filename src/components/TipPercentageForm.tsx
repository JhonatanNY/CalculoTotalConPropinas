
const tipOptions = [
  {
    id: 'tip-10',
    value: .10,
    label: '10%'
  },
  {
    id: 'tip-20',
    value: .20,
    label: '20%'
  },
  {
    id: 'tip-50',
    value: .50,
    label: '50%'
  },
]

type TipPercentageFormProps = {
  setTip: React.Dispatch<React.SetStateAction<number>>
  tip: number
}

export default function TipPercentageForm({setTip, tip} : TipPercentageFormProps) {

  return (
    <div>
      <h3 className="font-black text-2xl">Propina:</h3>
      <form>
        {tipOptions.map((t) => (
          <div className="flex gap-2" key={t.id}>
           <label htmlFor={t.id}>{t.label}</label> {''}
           <input  id={t.id} 
                   type="radio" 
                   name="tip" 
                   value={t.value}
                   onChange={ e => setTip(+e.target.value)}
                   checked={t.value === tip}
                   />

          </div>
        ))}
      </form>
    </div>
  )
}
