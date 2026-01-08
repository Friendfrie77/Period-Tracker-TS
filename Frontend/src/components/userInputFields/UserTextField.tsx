import {Field} from 'react-final-form';
import type {UserFieldProps} from './inputFields.types'

const UserTextField: React.FC<UserFieldProps> =({fieldName, type, isDisabled, spanHTMLFor, span}) =>{
    const userField =(
        <Field name = {`${fieldName}`}>
            {({input, meta}) =>(
                <div className='text-field'>
                    <input {...input} type = {`${type}`} disabled = {isDisabled} placeholder='' />
                    <label htmlFor={spanHTMLFor} className={`text-field-label ${meta.error && meta.touched && !meta.active  ? `span-error` : ''} ${meta.valid && meta.touched && !meta.active ? 'input-valid' : ''}`}>
                        <span className={`text-field text-field-span ${isDisabled ? 'input-disabled' : ''}`}>{span}</span>
                    </label>
                    {meta.error && meta.touched && <span className='error'>{meta.error}</span>}
                </div>
            )}
        </Field>
    )
    return userField
}
export default UserTextField