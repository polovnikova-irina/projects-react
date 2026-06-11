import {Component} from "react";
import {Box, Button, Checkbox, InputLabel, MenuItem, Select, TextField} from "@mui/material";
import {getCountries} from "./api.ts";

class Form extends Component {
    constructor(props) {
        super(props)

        this.state = ({
            form: {
                name: '',
                email: '',
                country: '',
                city: '',
                hasPhone: false,
                phoneNumber: '',
            },
            formError: '',
            countries: [],
            loading: false
        })
    }

    componentDidMount() {
        this.fetchCountries();
    }

    handleChange = (e) => {
        const {value, name, type, checked} = e.target;
        console.log(e)
        console.log(e.target)
        console.log('checked:', e.target.checked);
        this.setState((prev) => {
            const updateForm = {
                ...prev.form, [name]: type === 'checkbox' ? checked : value
            }

            if (name === 'hasPhone' && !checked) {
                updateForm.phoneNumber = '';
            }

            return {
                form: updateForm,
            };
        })
    }

    fetchCountries = () => {
        this.setState({loading: true});

        getCountries()
            .then((data) => {
                this.setState({
                    countries: data.data, loading: false,
                });
            })
            .catch((e) => {
                this.setState({loading: false});
            });
    };

    handleSubmit = (e) => {
        e.preventDefault();
        const {form} = this.state;

        const isEmpty =
            !form.name.trim() ||
            !form.email.trim() ||
            !form.country ||
            !form.city ||
            (form.hasPhone && !form.phoneNumber.trim());

        if (isEmpty) {
            this.setState({
                formError: 'Заполните все поля',
            });

            return;
        }

        this.setState({
            formError: '',
        });

        console.log(form);
    };

    render() {
        const {form, countries, formError} = this.state;

        const selectedCountry = countries.find((item) => item.country === form.country);

        const cities = selectedCountry ? selectedCountry.cities : [];

        return (<Box component='form' onSubmit={this.handleSubmit} sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            width: 400,
            margin: '40px auto',
        }}>
            <TextField fullWidth value={form.name} name='name' onChange={this.handleChange} label="Имя" variant="outlined"/>
            <TextField fullWidth value={form.email} name='email' onChange={this.handleChange} label="Email"
                       variant="outlined"/>
            <InputLabel>Страна</InputLabel>
            <Select
                name="country"
                value={form.country}
                label="Country"
                onChange={this.handleChange}>
                {countries.map((item) => (<MenuItem value={item.country}>{item.country}</MenuItem>))}
            </Select>
            <InputLabel>Город</InputLabel>
            <Select
                name="city"
                value={form.city}
                label="City"
                onChange={this.handleChange}
                disabled={!form.country}>
                {cities.map((city) => (<MenuItem key={city} value={city}>
                    {city}
                </MenuItem>))}
            </Select>
            <Checkbox name='hasPhone' checked={form.hasPhone} onChange={this.handleChange}/>
            {form.hasPhone &&
                <TextField fullWidth value={form.phoneNumber} name='phoneNumber' onChange={this.handleChange} label="телефон"
                           variant="outlined"/>}

            {formError && (<div>
                {formError}
            </div>)}
            <Button type='submit'>Отправить</Button>
        </Box>)
    }
}

export default Form