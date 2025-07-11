import blob1 from 'assets/blob1.svg';
import blob2 from 'assets/blob2.svg';
import blob3 from 'assets/blob3.svg';
import { Link } from 'react-router';
import './BannerSupport.scss';

const BannerSupport = () => {
	return (
		<div className='banner-support mobi-margin'>
			<div className='banner-support__block'>
				<div className='blob blob1'>
					<img src={blob1} loading='lazy' alt='img' />
				</div>
				<div className='blob blob2'>
					<img src={blob2} loading='lazy' alt='img' />
				</div>
				<div className='blob blob3'>
					<img src={blob3} loading='lazy' alt='img' />
				</div>
				<h2>Не знаете какой тариф выбрать?</h2>
				<p>
					В разделе помощь, узнайте подробнее о возможностях тарифов или
					свяжитесь с поддержкой.
					Напишите на почту info@kirapw.com
				</p>
				{/* <div className='banner-support__btn'>
					<Link to='/account/chat/'>Написать в поддержку </Link>
				</div> */}
			</div>
		</div>
	);
};

export default BannerSupport;
