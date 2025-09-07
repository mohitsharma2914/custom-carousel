import Carousel from "./components/Carousel"

function App() {
  return (
    <>
      <div>
        <h1 style={{textAlign: 'center', marginBottom: '24px'}}>Carousel</h1>
        <div>
          <Carousel>
            <img src="https://static.vecteezy.com/system/resources/thumbnails/052/248/075/small_2x/peacock-feather-wallpaper-hd-wallpaper-photo.jpeg" />
            <img src="https://cdn.wallpapersafari.com/51/21/wyvWxa.jpg" />
            <img src="https://m.media-amazon.com/images/I/61qbMx4oXJL._UF1000,1000_QL80_.jpg" />
            <img src="https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?auto=compress&cs=tinysrgb&dpr=1&w=500" />
            <img src="https://cdn.pixabay.com/photo/2018/01/14/23/12/nature-3082832_640.jpg" />
            <img src="https://m.media-amazon.com/images/I/61qbMx4oXJL._UF1000,1000_QL80_.jpg" />
            <img src="https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?auto=compress&cs=tinysrgb&dpr=1&w=500" />
          </Carousel> 
        </div>
        
      </div>
    </>
  )
}

export default App
