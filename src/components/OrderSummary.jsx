

const OrderSummary = ({selectedSeats, activeMovie}) => {
const totalAmount = selectedSeats.length*activeMovie.price

  return (
    <div className="order-summary">
        <h3>Rezervasyon Özeti</h3>
        <p>Seçilen Film : <strong>{activeMovie.title}</strong></p>
        <p>Seçilen Koltuklar: 

            {
                selectedSeats.length>0 ? (<span>{selectedSeats.sort((a,b)=>a-b).join(', ')}</span>) : (<span>Koltuk seçiniz</span>)
            }
        </p>
        <p>Bilet Adedi : <strong>{selectedSeats.length}</strong></p>
        <p>Toplam Tutar : <strong>{totalAmount} €</strong></p>



    </div>
  )
}

export default OrderSummary