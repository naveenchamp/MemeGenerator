import {Component} from 'react'
import {Meamer, Memegenerated, MemeText} from './styledComponents'

const fontSizesOptionsList = [
  {optionId: '8', displayText: '8'},
  {optionId: '12', displayText: '12'},
  {optionId: '16', displayText: '16'},
  {optionId: '20', displayText: '20'},
  {optionId: '24', displayText: '24'},
  {optionId: '28', displayText: '28'},
  {optionId: '32', displayText: '32'},
]

class MemeGenerator extends Component {
  state = {
    inputUrl: '',
    topText: '',
    bottomText: '',
    fontInput: '8',
    showMeme: false,
  }

  onImageChange = event => this.setState({inputUrl: event.target.value})

  onToptextChange = event => this.setState({topText: event.target.value})

  onBottomtextChange = event => this.setState({bottomText: event.target.value})

  onFontChange = event => this.setState({fontInput: event.target.value})

  onSubmit = event => {
    event.preventDefault()
    this.setState({showMeme: true})
  }

  render() {
    const {inputUrl, topText, bottomText, fontInput, showMeme} = this.state

    return (
      <Meamer>
        <form onSubmit={this.onSubmit}>
          <h1>Meme Generator</h1>

          <label htmlFor="imageUrl">Image URL </label>
          <input
            id="imageUrl"
            type="text"
            onChange={this.onImageChange}
            value={inputUrl}
            placeholder="Enter the image url"
          />

          <label htmlFor="topText">Top Text </label>
          <input
            id="topText"
            type="text"
            value={topText}
            onChange={this.onToptextChange}
            placeholder="Enter the Top text"
          />

          <label htmlFor="bottomText">Bottom Text </label>
          <input
            type="text"
            id="bottomText"
            onChange={this.onBottomtextChange}
            value={bottomText}
            placeholder="Enter the Bottom text"
          />

          <label htmlFor="fontsize">Font Size </label>
          <select id="fontsize" value={fontInput} onChange={this.onFontChange}>
            {fontSizesOptionsList.map(eachItem => (
              <option key={eachItem.optionId} value={eachItem.displayText}>
                {eachItem.displayText}
              </option>
            ))}
          </select>

          <button type="submit">Generate</button>
        </form>

        {showMeme && (
          <Memegenerated bgimage={inputUrl} data-testid="meme">
            <MemeText fontSize={fontInput} position="top">
              {topText}
            </MemeText>
            <MemeText fontSize={fontInput} position="bottom">
              {bottomText}
            </MemeText>
          </Memegenerated>
        )}
      </Meamer>
    )
  }
}

export default MemeGenerator
