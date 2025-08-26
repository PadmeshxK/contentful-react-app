import image from './assets/hero.svg'

const Hero = () => {
  return (
    <section className="hero">
        <div className="hero-container">
            <div className="content">
                <h2>Contentful CMS</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos expedita nobis quaerat architecto! Eius repellendus eos, culpa veritatis veniam deleniti at qui repudiandae. Neque laudantium ullam sunt fugiat totam maxime.</p>
            </div>
            <img src={image} alt="hero" className='hero-image'/>
        </div>
    </section>
  )
}
export default Hero