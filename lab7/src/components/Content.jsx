import React from 'react'
import Image from './Image'

class Content extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      width: 500,
      show: true,
      color6: false,
      color7: false,
      changed6: false,
      changed7: false,
    }
  }

  toggle6 = () => {
    this.setState({ color6: !this.state.color6, changed6: true })
  }

  toggle7 = () => {
    this.setState({ color7: !this.state.color7, changed7: true })
  }

  add = () => {
    this.setState({ show: true })
  }

  bigger = () => {
    this.setState({ width: this.state.width * 1.1 })
  }

  smaller = () => {
    this.setState({ width: this.state.width * 0.9 })
  }

  remove = () => {
    this.setState({ show: false })
  }

  render() {
    var style6 = {}
    var style7 = {}
    if (this.state.color6) {
      style6 = { backgroundColor: '#058f8f', color: 'white' }
    } else if (this.state.changed6) {
      style6 = { backgroundColor: '#f5f505', color: 'black' }
    }
    if (this.state.color7) {
      style7 = { backgroundColor: '#f5f505', color: 'red' }
    } else if (this.state.changed7) {
      style7 = { backgroundColor: '#bde58b', color: 'black' }
    }

    return (
      <main>
        <h3>Хобі</h3>
        <ul>
          <li>Волейбол</li>
          <li>Плавання</li>
          <li>Комп'ютерні ігри</li>
        </ul>

        <h3 onClick={this.toggle6} style={style6}>
          Улюблені серіали
        </h3>
        <ol onClick={this.toggle7} style={style7}>
          <li>Дивергент</li>
          <li>Голодні ігри</li>
          <li>Паперовий будинок</li>
        </ol>

        <h3>Моє улюблене місто - Луцьк</h3>
        <p>
          Найбільше мені подобається Луцьк, бо це моє рідне місто. Тут є
          старовинний Луцький замок Любарта, який видно з багатьох місць, і біля
          нього гарно гуляти влітку та восени. Місто не дуже велике, тому легко
          дійти пішки майже куди завгодно, а в центрі багато кав'ярень і
          скверів.
        </p>

        <div>
          {this.state.show && (
            <a href="https://lutskrada.gov.ua/">
              <Image
                src="./images/city.jpg"
                alt="Луцький замок"
                width={this.state.width}
              />
            </a>
          )}
        </div>

        <div className="buttons">
          <button onClick={this.add}>Додати</button>
          <button onClick={this.bigger}>Збільшити</button>
          <button onClick={this.smaller}>Зменшити</button>
          <button onClick={this.remove}>Видалити</button>
        </div>
      </main>
    )
  }
}

export default Content
