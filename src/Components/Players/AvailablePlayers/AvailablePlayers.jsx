import React from 'react';
import PlayerCard from './PlayerCard/PlayerCard';

const AvailablePlayers = ({playersData, coins, setCoins, selectedPlayer, setSelectedPlayer}) => {
    // console.log(playersData)
    // console.log(selectedPlayer)
    return (
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-10'>
            {
                playersData.map((player, index) => {
                    // console.log(player) 
                    return (

                        <PlayerCard key={index} 
                        player={player} 
                        // isSelected= {isSelected}
                        coins={coins} 
                        setCoins={setCoins} 
                        selectedPlayer={selectedPlayer} 
                        setSelectedPlayer={setSelectedPlayer}></PlayerCard>
                        
                    )
                })
            }
            
        </div>
    );
};

export default AvailablePlayers;