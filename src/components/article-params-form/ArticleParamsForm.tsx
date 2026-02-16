import { ArrowButton } from 'src/ui/arrow-button';
import { Text } from 'src/ui/text';
import { Button } from 'src/ui/button';
import { useRef, useState } from 'react';
import clsx from 'clsx';

import styles from './ArticleParamsForm.module.scss';
import { useOutsideClick } from './hooks/useOutsideClick';

type ArticleParamsFormProps = {
	children: React.ReactNode;
	onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
	onReset: () => void;
};

export const ArticleParamsForm = ({children, onSubmit, onReset}: ArticleParamsFormProps) => {

	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const rootRef = useRef<HTMLDivElement>(null);

	useOutsideClick({isOpen: isMenuOpen, rootRef, onClick: () => setIsMenuOpen(false)})

	return (
		<>
			<ArrowButton isOpen={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)} />
			<aside ref={rootRef} className={clsx(styles.container, { [styles.containerOpen]: isMenuOpen })}>
				<form className={styles.form} onSubmit={onSubmit} onReset={onReset}>
					<Text as='h1' size={31} weight={800} uppercase dynamicLite>
						Задайте параметры
					</Text>
					{children}
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear'/>
						<Button title='Применить' htmlType='submit' type='apply'/>
					</div>
				</form>
			</aside>
		</>
	);
};
