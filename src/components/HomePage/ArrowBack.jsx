import arrowIcon from '@/assets/icon/arrow-left.svg';

function ArrowBack ({onClick}) {

    return(
        <img src={arrowIcon} alt="Voltar" className='arrowBack' data-aos="fade-left" data-aos-duration="400" onClick={onClick}/>
    )
}

export default ArrowBack;