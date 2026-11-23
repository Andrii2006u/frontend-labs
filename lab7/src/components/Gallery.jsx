import GoodsCard from './GoodsCard'

var goods = [
  { id: 1, name: 'Волейбольний м\'яч', price: 850, photo: './images/goods1.jpg' },
  { id: 2, name: 'Окуляри для плавання', price: 420, photo: './images/goods2.jpg' },
  { id: 3, name: 'Ігрова миша', price: 990, photo: './images/goods3.jpg' },
  { id: 4, name: 'Механічна клавіатура', price: 1900, photo: './images/goods4.jpg' },
  { id: 5, name: 'Навушники', price: 1300, photo: './images/goods5.jpg' },
  { id: 6, name: 'Спортивна сумка', price: 760, photo: './images/goods6.jpg' },
]

function Gallery() {
  return (
    <div>
      <h3>Галерея товарів</h3>
      <div className="gallery">
        {goods.map((g) => (
          <GoodsCard key={g.id} name={g.name} price={g.price} photo={g.photo} />
        ))}
      </div>
    </div>
  )
}

export default Gallery
