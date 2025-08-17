export type Either<L, R> = Left<L> | Right<R>

export class Left<L> {
	constructor(public value: L) {
		this.value = value
	}

	isLeft(): this is Left<L> {
		return true
	}

	isRight(): this is Right<never> {
		return false
	}
}

export class Right<R> {
	constructor(public value: R) {
		this.value = value
	}

	isLeft(): this is Left<never> {
		return false
	}

	isRight(): this is Right<R> {
		return true
	}
}

export const left = <L, R>(l: L): Either<L, R> => {
	return new Left(l)
}

export const right = <L, R>(r: R): Either<L, R> => {
	return new Right(r)
}

export const handleEither = <L, R>(
	either: Either<L, R>,
	onLeft: (value: L) => void,
	onRight: (value: R) => void
) => {
	if (either.isLeft()) {
		onLeft(either.value)
	} else {
		onRight(either.value)
	}
}
