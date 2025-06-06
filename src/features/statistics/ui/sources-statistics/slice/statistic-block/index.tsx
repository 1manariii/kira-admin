import { FC } from 'react';
import { Line, LineChart, ResponsiveContainer, Tooltip } from 'recharts';

interface IProps {
	data: { [x: string]: string | number | undefined }[];
	title: string;

	lines: {
		dataKey: string;
		name: string;
		color: string;
	}[];
}

export const StatisticBlock: FC<IProps> = ({ data, title, lines }) => {
	return (
		<div>
			<div className='statistics-diagram-block contact-views-diagram'>
				<p className='statistics-diagram-block__source'>{title}</p>

				<ResponsiveContainer width='100%' height={313}>
					<LineChart
						width={500}
						height={418}
						data={data}
						margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
					>
						<Tooltip
							labelFormatter={(value, payload) => {
								return payload?.[0]?.payload?.date;
							}}
						/>

						{lines?.map(item => (
							<Line
								key={item.dataKey}
								type='monotone'
								name={item.name}
								dataKey={item.dataKey}
								strokeWidth='3px'
								stroke={item.color}
								activeDot={{ r: 8 }}
							/>
						))}
					</LineChart>
				</ResponsiveContainer>

				<div className='statistics-diagram-block__date'>
					{!!data.length && (
						<>
							<p>{data[0].date}</p>
							<p>{data.at(-1)?.date}</p>
						</>
					)}
				</div>
			</div>
		</div>
	);
};
