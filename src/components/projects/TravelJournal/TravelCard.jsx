import LocIcon from '../../../assets/icons/LocIcon.png';


export default function TravelCard(whatever){
    console.log(whatever) //returns as {"whatever": {....}}
    const props = whatever.whatever;
    return (
        <article>
                <section className='travel-section'>
                    <img className='travel-place-image' src={props.Img} alt="image"/>
                    <div className='travel-place-text'>
                        <div className='travel-place-text-location'>
                            <span className='travel-place-loc-span'><img src={LocIcon} className='travel-place-loc-icon' alt='icon' height="14px"/>{props.Loc}</span>
                            <a href={props.LocLink} className='travel-place-loc-link'>view on calender</a>
                        </div>
                        <h1 className='travel-place-name'>{props.Name}</h1>
                        <p className='travel-place-date'><b>{props.Dates}</b></p>
                        <p className='travel-place-desc'>{props.Desc}</p>
                    </div>
                </section>
            </article>
    )
}

// export default function TravelCard({Loc, LocLink, Name, Dates, Desc, Img}){
//     return (
//         <article>
//                 <section className='travel-section'>
//                     <img className='travel-place-image' src={Img} alt="fiji"/>
//                     <div className='travel-place-text'>
//                         <div className='travel-place-text-location'>
//                             <span className='travel-place-loc-span'><img src={LocIcon} className='travel-place-loc-icon' alt='icon' height="14px"/>{Loc}</span>
//                             <a href={LocLink} className='travel-place-loc-link'>view on calender</a>
//                         </div>
//                         <h1 className='travel-place-name'>{Name}</h1>
//                         <p className='travel-place-date'><b>{Dates}</b></p>
//                         <p className='travel-place-desc'>{Desc}</p>
//                     </div>
//                 </section>
//             </article>
//     )
// }