import React from 'react'

export default function Gallery(){
	const imgs = [
		'/image/durga01.png',
		'/image/durga02.png',
		'/image/durga03.png',
		'/image/durga04.png',
		'/image/durga05.png',
		'/image/durga06.png',
		'/image/durga07.png',
		'/image/durga08.png'
	]

	return (
		<section className="gallery-section" id="gallery">
			<div className="gallery-inner">
				<header className="gallery-header">
					<h2>Gallery</h2>
					<p>Learning provides the environment and inspiration to create and exhibit that brings people together to build connections to community.</p>
				</header>

				<div className="gallery-grid">
					{imgs.map((src, i) => (
						<div key={i} className={`grid-item item-${i+1}`}>
							<img src={process.env.PUBLIC_URL + src} alt={`durga-${i+1}`} />
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

