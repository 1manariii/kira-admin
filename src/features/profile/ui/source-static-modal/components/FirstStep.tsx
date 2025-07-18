import ProductItem from "./ProductItem";

export default function FirstStep({ nextStep }: { nextStep: (value:number) => void }) {
    const productInfo = [
        {
            id: 1,
            title: 'Шаблоном Excel',
            description: 'Загружайте много товаров, обновляйте их цены и остатки с помощью шаблона.',
            large: true,
        },
        {
            id: 2,
            title: 'Вручную',
            description:
                'Добавляйте товары по одному или сразу несколько вариантов. Можно создать новый или скопировать товар, который уже есть в каталоге.',
            large: true,
        },
        {
            id: 3,
            title: 'Рассылка на email',
        },
        {
            id: 4,
            title: 'Загрузка через API',
        },
        {
            id: 5,
            title: 'Ссылка на yml-файл',
            fullWidth: true,
        },
    ];
    return (
        <div className="modal__product-add">
            {productInfo.map((product) => (
                <ProductItem
                    key={product.id}
                    title={product.title}
                    description={product.description}
                    large={product?.large}
                    fullWidth={product?.fullWidth}
                    nextStep={nextStep}
                />
            ))}
        </div>
    );
}
