import './Search.css';
import React from 'react';


class Search extends React.Component
{
    state =
        {
            search: "",
            type: "all",
            page: 1
        }
    handleKey = (event) =>
    {
        if (event.key == 'Enter')
        {
            this.props.searchMovie
                (
                    this.state.search,
                    this.state.type

                );
        }
    }
    handleFilter = (event) =>
    {
        this.setState
            (
                () => ({ type: event.target.dataset.type }),
                () => { this.props.searchMovie(this.state.search, this.state.type); }
            );
    }
    prevPage = () =>
    {
        this.setAtate
            (
                () => (this.state.page > 1 ? { page: this.state.page - 1 } : { page: 1 }),
                () => { this.props.searchMovie(this.state.search, this.state.type, this.state.page) }
        )

    }

    nextPage = () =>
    {
        this.setAtate
            (
                () => (this.state.page > 1 ? { page: this.state.page - 1 } : { page: 1 }),
                () => { this.props.searchMovie(this.state.search, this.state.type, this.state.page) }
            )

    }

    render()
    {

        return (
            <>
            <div className="search">
                <input type="search"
                    placeholder="Поиск"
                    value={this.state.search}
                    onChange={(e) => this.setState({ search: e.target.value })}
                    onKeyUp={ this.handleKey }
                    />
            </div>
            <div className="radio">
                    <label><input type="radio" name="catefory" data-type="all"   onChange={this.handerFilter} />ALL    </label>
                    <label><input type="radio" name="catefory" data-type="movie" onChange={this.handerFilter} />Movies   </label>
                    <label><input type="radio" name="catefory" data-type="series" onChange={this.handerFilter} />Series   </label>
                    <label><input type="radio" name="catefory" data-type="game"   onChange={this.handerFilter} />Games    </label>
            
                </div>
                <div className='pagination">
                 <button className="btn" onClick={ this.prevPage } >Prev</button>
                 <button className="btn" onClick={ this.prevPage } >Next</button>
                </div>
              
                 
             </> 
        )
    }
}

export default Search;