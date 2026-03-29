import React, { useEffect, useState } from 'react';
import { CiFlag1 } from 'react-icons/ci';
import { toast } from 'react-toastify';


const PlayerCard = ({player, coins, setCoins, selectedPlayer, setSelectedPlayer}) => {
    //  const isSelected = selectedPlayer.some(p=>p.id === player.id);
    // console.log(isSelected)

    const [isSelected, setIsSelected] = useState(false)
   
    const id=player.id;
        useEffect(() => {
            const stored = JSON.parse(localStorage.getItem('players')) || [];
            console.log(stored)

            const exists = stored.find(item => item.id === player.id);

            if (exists) {
                
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setIsSelected(true)
            }

        }, [id]);
        
    const handleIsSelected = (player) =>{

        const newCoins = coins - player.price 
        if(newCoins > 0){
            setCoins(coins - player.price)
        }else{
            toast.warning(`Not enough coins to purchase the ${player.playerName}!!!`)
            return
        }


        const availableStorage = JSON.parse(localStorage.getItem('players')) || []
        const newPlayers = [...availableStorage, player]
        localStorage.setItem('players', JSON.stringify(newPlayers))

        toast.success(`${player.playerName} is selected.`)
        setIsSelected(true)
        const newSelectedPlayer = [...selectedPlayer, player]
        setSelectedPlayer(newSelectedPlayer)
        
    }


    return (
        <div className="card bg-base-100 shadow-sm ">
            <figure >
                <img
                src={player.playerImage}
                alt={player.playerName} 
                className='border-2 border-pink-600 rounded-3xl overflow-hidden w-full h-80 object-center'/>
            </figure>
 

            <div className='card-body'> 
                    <section className="flex  text-2xl font-bold">
                        <span className='mr-2'>0 </span>
                        <span> {player.playerName}</span>
                    </section>  

                    <section className="flex justify-between items-center text-xl font-bold">
                        <div className="flex items-center">
                            <span className='mr-2'><CiFlag1 /></span>

                            <span>{player.playerCountry}</span>  
                        </div>
                        <button className='btn'>{player.playerType}</button>
                    </section> 

                    <section className="divider"></section> 

                    <section className='text-lg font-semibold'>Rating: {player.rating}</section> 
                        
                    <section className="flex justify-between text-lg font-semibold">
                        <span>{player.batStyle}</span>
                        <span className='opacity-50'>{player.bowlingStyle}</span>
                    </section>   

                    <section className="flex  justify-between items-center text-lg font-bold">
                        <span>Price: ${player.price}</span>

                        <button className='btn ' onClick={()=>handleIsSelected(player)} disabled={isSelected}>
                            {
                                isSelected ? 'Selected' : 'Choose Player'
                            }
                        </button>
                    </section>      
                    
            </div>

        </div>
        
    );
};

export default PlayerCard;