/** --------------------------------------------------------
* Author Tien Tran
* Email tientran0019@gmail.com
* Phone 0972970075
*
* Created: 2024-11-21 18:43:44

* Last updated on: 2024-11-21 18:43:44
* Last updated by: Tien Tran
*------------------------------------------------------- */

import { Table } from 'nextra/components'
import CopyToClipboard from 'src/components/CopyToClipboard'
import styles from './properties.module.css'
import Content from './content.mdx'

const ApiReference = () => {
	return (
		<div>
			<div className='grid grid-cols-1 2xl:grid-cols-2 gap-5 w-full'>
				<div className='flex-1 min-w-0 order-2 2xl:order-1'>
					<h5 className='font-semibold tracking-tight text-slate-900 dark:text-slate-100 flex-1 text-lg'>Request Body</h5>
					<h5 className='font-semibold tracking-tight text-slate-900 dark:text-slate-100 flex-1 text-lg'>Query Parameters</h5>
					<div className={styles.scroll}>
<Table className={styles.table}>
<colgroup>
<col className={styles.fieldColumn} />
<col className={styles.typeColumn} />
<col />
</colgroup>
						<tbody>
							<Table.Tr className='border-0'>
								<Table.Td className='border-0'><code>query</code></Table.Td>
								<Table.Td className='border-0'><code>`string`</code></Table.Td>
<Table.Td className="border-0">


									Từ khoá tìm kiếm eSim theo tên, id, quốc gia hoặc khu vực
								</Table.Td>
							</Table.Tr>
							<Table.Tr className='border-0'>
								<Table.Td className='border-0'><code>take</code></Table.Td>
								<Table.Td className='border-0'><code>`number`</code></Table.Td>
<Table.Td className="border-0">


									Số lượng kết quả trả về cho một trang
								</Table.Td>
							</Table.Tr>
							<Table.Tr className='border-0'>
								<Table.Td className='border-0'><code>skip</code></Table.Td>
								<Table.Td className='border-0'><code>`number`</code></Table.Td>
<Table.Td className="border-0">


									Chỉ mục ban đầu để trả về kết quả.
								</Table.Td>
							</Table.Tr>
						</tbody>
					</Table>
</div>

					<h5 className='font-semibold tracking-tight text-slate-900 dark:text-slate-100 flex-1 text-lg'>Responses</h5>

					count
					required
					integer
					next
					string
					previous
					string
					results
					required
					Contract[]
				</div>
				<div className='flex-1 min-w-0 order-1 2xl:order-2'>
					<div className="flex items-center gap-2 mt-5 border-gray-200 dark:border-gray-600 border p-1 rounded-md">
						<div className='px-3 py-1.5 text-xs text-white duration-150 bg-blue-500 rounded-[4px]'>GET</div>
						<div className='flex-1'>
							<code>/api/v1/esims</code>
						</div>
						<CopyToClipboard value={`${process.env.NEXT_PUBLIC_PARTNERS_API_URL}/api/v1/esims`} />
					</div>
					<div className='flex items-center mt-8'>
						<h5 className='font-semibold tracking-tight text-slate-900 dark:text-slate-100 flex-1 text-lg'>Sample Request</h5>
						<a target="_black" className="text-brand" href={`${process.env.NEXT_PUBLIC_PARTNERS_API_URL}/api`}>Try it on Swagger</a>
					</div>
					<h5 className='font-semibold tracking-tight text-slate-900 dark:text-slate-100 flex-1 text-lg'>Sample Response</h5>
					<Content>

					</Content>
				</div>
			</div>
		</div>
	);
};

export default ApiReference;
