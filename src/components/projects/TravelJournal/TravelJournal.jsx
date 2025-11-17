import Globe from '../../../assets/Globe.png';
import TravelCard from './TravelCard'
import Fiji from '../../../assets/Fiji.png';
import SydneyOperaHouse from '../../../assets/SydneyOperaHouse.png'
import Geirangerfjord from '../../../assets/Geirangerfjord.png'


export default function TravelJournal(){

    const data = [
        {
            "Loc": "JAPAN",
            "LocLink": "https://maps.app.goo.gl/7DKpReBjvhjUMGyw5",
            "Name": "Mount Fuji",
            "Img": Fiji,
            "Dates": "12 Jan, 2023 - 20 Jan, 2023",
            "Desc": "Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists."
        },
        {
            "Loc": "NORWAY",
            "LocLink": "https://maps.app.goo.gl/eFFprAiXudvR11e59",
            "Name": "Geirangerfjord",
            "Img":Geirangerfjord,
            "Dates": "01 Oct, 2024 - 18 Nov, 2024",
            "Desc": "The Geiranger Fjord is a fjord in the Sunnmøre region of Møre og Romsdal county, Norway. It is located entirely in the Stranda Municipality."
        },
        {
            "Loc": "AUSTRALIA",
            "LocLink": "https://maps.app.goo.gl/1cSuxJQvnsDGHJKc7",
            "Name": "Sydney Opera House",
            "Img": SydneyOperaHouse,
            "Dates": "27 May, 2023 - 8 Jun, 2023",
            "Desc": "The Sydney Opera House is a multi-venue performing arts centre in Sydney. Located on the banks of the Sydney Harbour, it is often regarded as one of the 20th century's most famous and distinctive buildings."
        }
    ]

    return (
        <>
            <header className="travel-header">
                <img className="travel-globe-image" src={Globe} alt="globe" />
                <h3 className="travel-header-heading">My travel journal</h3>
            </header>
            <TravelCard whatever={data[0]}/>
            <TravelCard whatever={data[1]} />
            <TravelCard whatever={data[2]} />
        </>
    )
}