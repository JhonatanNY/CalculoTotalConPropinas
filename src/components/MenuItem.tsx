
import type { MenuItems } from '../types/index'


type MenuItemProps = {
    item: MenuItems
    addItem: (item: MenuItems) => void
}

export default function MenuItem({item, addItem} : MenuItemProps) {
  return (

    <button onClick={() => addItem(item)} className='border-2 border-teal-400 hover:bg-teal-200 w-full p-3 flex justify-between cursor-pointer rounded-lg'>
        <p>{item.name}</p>
        <p className='font-black'>{item.price.toLocaleString('es-PE',{ style:'currency',currency:'PEN'})}</p>
    </button>
    
  )
}
