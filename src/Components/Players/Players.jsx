import React, { use, useState } from 'react';
import AvailablePlayers from './AvailablePlayers/AvailablePlayers';
import SelectedPlayers from './SelectedPlayers/SelectedPlayers';




const Players = ({playerPromise, coins, setCoins}) => {
    const playersData = use(playerPromise)
    // console.log(playersData)
    const [selectedTab, SetSelectedTab] = useState("Available")
    const [selectedPlayer, setSelectedPlayer] = useState([])
    const availableStorage = JSON.parse(localStorage.getItem('players')) || []
    

    const handleTab = (tab) =>{
        SetSelectedTab(tab)
    }

    return (
        <div className='container mx-auto space-y-6 mt-10 p-5 md:p-0'>
            <section className='flex justify-between'>
                <h4 className='container mx-auto text-xl md:text-2xl font-black'>
                    {
                        selectedTab === 'Available'? `Available Players: ${playersData.length - selectedPlayer.length}`: `Selected Players ${selectedPlayer.length}/${playersData.length}`
                    }

                </h4>

                <div className='flex'>
                    <button 
                    onClick={()=>handleTab('Available')} 
                    className={`btn rounded-l-2xl rounded-r-none px-6   
                    ${selectedTab === 'Available' && 'bg-[#E7FE29]'}`}>Available</button>

                    <button 
                    onClick={()=>handleTab('Selected')} 
                    className={`btn rounded-r-2xl rounded-l-none px-6
                    ${selectedTab === 'Selected' && 'bg-[#E7FE29]'}`}>Selected ({availableStorage.length})</button>
                </div>
            </section>

            {
                selectedTab === "Available"? 
                <AvailablePlayers 
                    playersData={playersData} 
                    coins={coins} 
                    setCoins={setCoins} 
                    selectedPlayer={selectedPlayer} 
                    setSelectedPlayer={setSelectedPlayer}></AvailablePlayers> : 
                    <SelectedPlayers 
                    // selectedPlayer={selectedPlayer}
                    selectedPlayer={availableStorage}
                    setSelectedPlayer={setSelectedPlayer}
                    coins={coins} 
                    setCoins={setCoins} >    
                    </SelectedPlayers>
            }

            
        </div>
    );
};

export default Players;