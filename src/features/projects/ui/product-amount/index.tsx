import { useProjectByIdActions } from '../../api';
import React, { FC, useEffect, useState } from 'react';
import { useDebounce } from 'use-lodash-debounce';

interface IProps {
	data: any;
	id: number;
}

const ProductsAmount: FC<IProps> = ({ data, id }) => {
	const { updateProductCount } = useProjectByIdActions();
	const [productAmount, setProductAmount] = useState(data.count);
	const debouncedValue = useDebounce(productAmount, 700);

	const changeAmount = async (count?: string) => {
		const amount = count || productAmount;

		try {
			if (amount !== data.count) {
				await updateProductCount.mutateAsync({
					id: id,
					count: amount,
					product_id: data.id
				});
			}
		} catch (error) {
			console.log(error);
		}
	};

	const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = event.target;
		setProductAmount(value);
	};

	useEffect(() => {
		changeAmount(debouncedValue);
	}, [debouncedValue]);

	return (
		<>
			<input
				type='number'
				style={{ border: 'none', outline: 'none' }}
				value={productAmount}
				onChange={handleAmountChange}
			/>
		</>
	);
};

export default ProductsAmount;
