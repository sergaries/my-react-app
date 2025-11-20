import React from 'react';
import './Card.css';

const Card = ({ title, image, price, description }) => {
	return (
		<div className="card-product">
			{image && (
				<img src={image} alt={title} className="card-product__image" />
			)}
			<div className="card-product__body">
				<h2 className="card-product__title">{title}</h2>
				<p className="card-product__description">{description}</p>
				<div className="card-product__footer">
					<span className="card-product__price">{price} ₽</span>
					<button className="card-product__button">В корзину</button>
				</div>
			</div>
		</div>
	);
};

export default Card;