import { useEffect, useState } from 'react'
import type { MenuItems, OrderItem } from '../types'



export default function useOrder() {

    const initialOrder = () => {
        const localStorageOrder = localStorage.getItem('order')
        return localStorageOrder ? JSON.parse(localStorageOrder) : []
    }

    const initialTip = () => {
        const localStorageTip = localStorage.getItem('tip')
        return localStorageTip ? JSON.parse(localStorageTip) : 0
    }
    

    const [order, setOrder] = useState<OrderItem[]>(initialOrder)
    const [tip, setTip] = useState(initialTip)

    useEffect(() => {
        localStorage.setItem('order',JSON.stringify(order))
        localStorage.setItem('tip',JSON.stringify(tip))
    },[order,tip])
    

    const addItem = (item : MenuItems) => {
        const itemExist = order.find(a => a.id === item.id)
     
        if(itemExist) {
            console.log('actualizando')
            const updateOrder = order.map(a => {
                if(a.id === item.id){
                    return {
                        ...a,
                        quantity: a.quantity + 1
                    }
                }
                return a
            })   
            setOrder(updateOrder)   
           
        }else{
            const newItem: OrderItem = {...item, quantity:1}
            setOrder([...order,newItem])
            
        }
    }

    function removeItem(id: MenuItems['id']){

        const resultado = order.filter((o) => o.id !== id )
        setOrder(resultado)
    }

    const placeOrder = () => {
        setOrder([])
        setTip(0)
    }
     

  return {
    order,
    tip,
    setTip,
    addItem,
    removeItem,
    placeOrder
  }
    
}
