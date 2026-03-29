import React from 'react';
import { FaUser } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';
import { toast } from 'react-toastify';

const SelectedPlayers = ({selectedPlayer, setSelectedPlayer, coins, setCoins}) => {
    // console.log(selectedPlayer)

    const handleSelectedPlayer = (player) =>{
        // console.log(player , 'delate player info')
        // console.log(selectedPlayer, 'selectedPlayer')
        
        // const filteredPlayer = selectedPlayer.filter(
        //    ( getPlayer) => getPlayer.playerName != player.playerName);
        
        // console.log(filteredPlayer, 'filterPlayer')

        const stored = JSON.parse(localStorage.getItem('players')) || [];

        const updated = stored.filter(item => item.id !== player.id);

        localStorage.setItem('players', JSON.stringify(updated));

        toast.success(`${player.playerName} is remove to selected list`)
        setSelectedPlayer(updated)
        setCoins(coins + player.price)
    }

    return (
       <>
       {
        selectedPlayer.map((player, index) => {
            return  <div key={index} className='font-medium border border-pink-300 rounded-2xl py-5 px-5 md:px-10 flex justify-between items-center'>
                    <section>
                        {/* <img src="" alt="" /> */}
                        <div>
                            <h2 className='flex items-center gap-2 font-bold'><FaUser></FaUser> {player.playerName}</h2>
                            <p className='text-start'>{player.playerType}</p>
                        </div>
                    </section>
                    <section>
                        <button 
                        onClick={()=>handleSelectedPlayer(player)} 
                        className='btn rounded-full p-3  '><MdDelete className='fill-red-500 text-lg' /></button>
                    </section>
                </div>
        })
       }
       </>
    );
};

// Jakaria Masum
export default SelectedPlayers;