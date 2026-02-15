import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties, useState, useEffect } from 'react';
import clsx from 'clsx';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import { contentWidthArr, defaultArticleState, fontColors, fontFamilyOptions, fontSizeOptions, OptionType } from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';
import { Select } from './ui/select';
import { RadioGroup } from './ui/radio-group';
import { Separator } from './ui/separator';

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

const App = () => {
	const [pageState, setPageState] = useState(defaultArticleState);
	const [formState, setFormState] = useState(pageState);

	const handleFormStateChange = (key: keyof typeof formState) => (value: OptionType) => {
		setFormState(prevState => ({
			...prevState,
			[key]: value,
		}));
	};

	const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setPageState(formState);
	};

	const handleFormReset = () => {
		setFormState(defaultArticleState);
		setPageState(defaultArticleState);
	};

	return (
		<main
			className={clsx(styles.main)}
			style={
				{
					'--font-family': pageState.fontFamilyOption.value,
					'--font-size': pageState.fontSizeOption.value,
					'--font-color': pageState.fontColor.value,
					'--container-width': pageState.contentWidth.value,
					'--bg-color': pageState.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm onSubmit={handleFormSubmit} onReset={handleFormReset}>
				<Select 
					title='Шрифты' 
					selected={formState.fontFamilyOption} 
					options={fontFamilyOptions} 
					onChange={handleFormStateChange('fontFamilyOption')}/>

				<RadioGroup
					title='Размер шрифта'
					selected={formState.fontSizeOption}
					options={fontSizeOptions}
					onChange={handleFormStateChange('fontSizeOption')} 
					name='fontSize'/>

				<Select 
					title='Цвет шрифта' 
					selected={formState.fontColor} 
					options={fontColors} 
					onChange={handleFormStateChange('fontColor')}/>

				<Separator/>

				<Select 
					title='Цвет фона' 
					selected={formState.backgroundColor} 
					options={fontColors} 
					onChange={handleFormStateChange('backgroundColor')}/>

				<Select 
					title='Ширина контента' 
					selected={formState.contentWidth} 
					options={contentWidthArr} 
					onChange={handleFormStateChange('contentWidth')}/>
			</ArticleParamsForm>
			<Article />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
