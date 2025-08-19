import { HttpException } from './http-exception'

export class InternalDatabaseErrorException extends HttpException {
	constructor(message: string = 'Internal Database Error') {
		super(message, 500)
	}
}
