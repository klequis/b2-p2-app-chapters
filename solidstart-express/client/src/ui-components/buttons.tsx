import Trash2 from 'lucide-solid/icons/trash-2'
import CircleAlert from 'lucide-solid/icons/circle-alert'


export function Buttons() {
  return (
    <>
      <div>
        <button >Primary</button>
        <button >Safe</button>
        <button >Warning</button>
        <button >Danger</button>
      </div>
      <div >
        <button ><Trash2 /></button>
        <button ><CircleAlert /></button>
        
      </div>
    </>
  )
}
